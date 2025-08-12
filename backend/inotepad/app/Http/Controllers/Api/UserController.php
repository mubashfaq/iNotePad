<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        try {
            $users = User::select('id', 'name', 'email', 'created_at', 'updated_at')->get();

            return response()->json([
                'success' => true,
                'message' => 'Users retrieved successfully',
                'data' => $users
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve users',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $validator = Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'email' => 'required|string|email|max:255|unique:users',
                'password' => 'required|string|min:8'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation error',
                    'errors' => $validator->errors()
                ], 422);
            }

            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password)
            ]);

            return response()->json([
                'success' => true,
                'message' => 'User created successfully',
                'data' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'created_at' => $user->created_at,
                    'updated_at' => $user->updated_at
                ]
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id): JsonResponse
    {
        try {
            $user = User::select('id', 'name', 'email', 'created_at', 'updated_at')->find($id);

            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not found'
                ], 404);
            }

            return response()->json([
                'success' => true,
                'message' => 'User retrieved successfully',
                'data' => $user
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Login user and return token.
     */
    public function login(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation error',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials'
            ], 401);
        }

        $token = $user->createToken('notepad-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                ],
                'token' => $token,
                'token_type' => 'Bearer',
            ]
        ]);
    }


    public function me(Request $request)
    {
        return response()->json([
            'success' => true,
            'user' => $request->user()
        ]);
    }



    /**
     * Logout the specified resource in storage.
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully'
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        try {
            $user = User::find($id);

            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not found'
                ], 404);
            }

            $validator = Validator::make($request->all(), [
                'name' => 'sometimes|required|string|max:255',
                'email' => 'sometimes|required|string|email|max:255|unique:users,email,' . $id,
                'password' => 'sometimes|required|string|min:8'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation error',
                    'errors' => $validator->errors()
                ], 422);
            }

            $updateData = [];
            if ($request->has('name')) {
                $updateData['name'] = $request->name;
            }
            if ($request->has('email')) {
                $updateData['email'] = $request->email;
            }
            if ($request->has('password')) {
                $updateData['password'] = Hash::make($request->password);
            }

            $user->update($updateData);

            return response()->json([
                'success' => true,
                'message' => 'User updated successfully',
                'data' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'created_at' => $user->created_at,
                    'updated_at' => $user->updated_at
                ]
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update user',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): JsonResponse
    {
        try {
            $user = User::find($id);

            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User not found'
                ], 404);
            }

            $user->delete();

            return response()->json([
                'success' => true,
                'message' => 'User deleted successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete user',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}

// <?php
// // app/Http/Controllers/Api/UserController.php

// namespace App\Http\Controllers\Api;

// use App\Http\Controllers\Controller;
// use App\Models\User;
// use Illuminate\Http\Request;
// use Illuminate\Http\JsonResponse;
// use Illuminate\Support\Facades\Hash;
// use Illuminate\Support\Facades\Auth;
// use Illuminate\Support\Facades\Validator;
// use Illuminate\Validation\Rules\Password;
// use Illuminate\Database\Eloquent\ModelNotFoundException;

// class UserController extends Controller
// {
//     /**
//      * Display a listing of users (Admin only)
//      */
//     public function index(Request $request): JsonResponse
//     {
//         // Add pagination and search functionality
//         $query = User::query();

//         // Search by name or email
//         if ($request->has('search') && !empty($request->search)) {
//             $search = $request->search;
//             $query->where(function($q) use ($search) {
//                 $q->where('name', 'like', "%{$search}%")
//                   ->orWhere('email', 'like', "%{$search}%");
//             });
//         }

//         // Order by creation date (newest first)
//         $query->orderBy('created_at', 'desc');

//         $users = $query->paginate($request->get('per_page', 15));

//         // Remove sensitive data
//         $users->getCollection()->makeHidden(['password', 'email_verified_at']);

//         return response()->json([
//             'status' => 'success',
//             'data' => $users
//         ]);
//     }

//     /**
//      * Store a newly created user (Registration)
//      */
//     public function store(Request $request): JsonResponse
//     {
//         $validator = Validator::make($request->all(), [
//             'name' => 'required|string|max:255|min:2',
//             'email' => 'required|string|email|max:255|unique:users,email',
//             'password' => [
//                 'required',
//                 'confirmed',
//                 Password::min(8)
//                     ->letters()
//                     ->mixedCase()
//                     ->numbers()
//                     ->symbols()
//             ],
//             'avatar' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048'
//         ]);

//         if ($validator->fails()) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Validation failed',
//                 'errors' => $validator->errors()
//             ], 422);
//         }

//         try {
//             $userData = [
//                 'name' => $request->name,
//                 'email' => $request->email,
//                 'password' => Hash::make($request->password),
//             ];

//             // Handle avatar upload if provided
//             if ($request->hasFile('avatar')) {
//                 $avatarPath = $request->file('avatar')->store('avatars', 'public');
//                 $userData['avatar'] = $avatarPath;
//             }

//             $user = User::create($userData);

//             // Create default user preferences
//             $user->preferences()->create([
//                 'default_font_size' => 'medium',
//                 'default_font_family' => 'Arial',
//                 'theme' => 'light',
//                 'editor_mode' => 'rich',
//                 'auto_save_interval' => 30,
//                 'default_note_privacy' => 'private'
//             ]);

//             // Generate API token
//             $token = $user->createToken('notepad-token')->plainTextToken;

//             return response()->json([
//                 'status' => 'success',
//                 'message' => 'User registered successfully',
//                 'data' => [
//                     'user' => $user->makeHidden(['password']),
//                     'token' => $token
//                 ]
//             ], 201);

//         } catch (\Exception $e) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Registration failed',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }

//     /**
//      * Display the specified user
//      */
//     public function show(Request $request, $id): JsonResponse
//     {
//         try {
//             // Users can only view their own profile unless they're admin
//             $authUser = $request->user();

//             if ($authUser->id != $id && !$authUser->is_admin) {
//                 return response()->json([
//                     'status' => 'error',
//                     'message' => 'Unauthorized access'
//                 ], 403);
//             }

//             $user = User::with(['preferences', 'notes' => function($query) {
//                 $query->where('is_trashed', false)
//                       ->orderBy('updated_at', 'desc')
//                       ->limit(5);
//             }])->findOrFail($id);

//             // Get user statistics
//             $stats = [
//                 'total_notes' => $user->notes()->where('is_trashed', false)->count(),
//                 'favorite_notes' => $user->notes()->where('is_favorite', true)->where('is_trashed', false)->count(),
//                 'categories_count' => $user->categories()->count(),
//                 'tags_count' => $user->tags()->count(),
//             ];

//             return response()->json([
//                 'status' => 'success',
//                 'data' => [
//                     'user' => $user->makeHidden(['password']),
//                     'stats' => $stats
//                 ]
//             ]);

//         } catch (ModelNotFoundException $e) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'User not found'
//             ], 404);
//         }
//     }

//     /**
//      * Update the specified user
//      */
//     public function update(Request $request, $id): JsonResponse
//     {
//         try {
//             $authUser = $request->user();

//             // Users can only update their own profile unless they're admin
//             if ($authUser->id != $id && !$authUser->is_admin) {
//                 return response()->json([
//                     'status' => 'error',
//                     'message' => 'Unauthorized access'
//                 ], 403);
//             }

//             $user = User::findOrFail($id);

//             $validator = Validator::make($request->all(), [
//                 'name' => 'sometimes|required|string|max:255|min:2',
//                 'email' => 'sometimes|required|string|email|max:255|unique:users,email,' . $id,
//                 'current_password' => 'sometimes|required_with:password|string',
//                 'password' => [
//                     'sometimes',
//                     'confirmed',
//                     Password::min(8)
//                         ->letters()
//                         ->mixedCase()
//                         ->numbers()
//                         ->symbols()
//                 ],
//                 'avatar' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048'
//             ]);

//             if ($validator->fails()) {
//                 return response()->json([
//                     'status' => 'error',
//                     'message' => 'Validation failed',
//                     'errors' => $validator->errors()
//                 ], 422);
//             }

//             $updateData = [];

//             // Update name
//             if ($request->has('name')) {
//                 $updateData['name'] = $request->name;
//             }

//             // Update email
//             if ($request->has('email')) {
//                 $updateData['email'] = $request->email;
//             }

//             // Update password (verify current password first)
//             if ($request->has('password')) {
//                 if (!$request->has('current_password') || !Hash::check($request->current_password, $user->password)) {
//                     return response()->json([
//                         'status' => 'error',
//                         'message' => 'Current password is incorrect'
//                     ], 400);
//                 }
//                 $updateData['password'] = Hash::make($request->password);
//             }

//             // Handle avatar upload
//             if ($request->hasFile('avatar')) {
//                 // Delete old avatar if exists
//                 if ($user->avatar) {
//                     \Storage::disk('public')->delete($user->avatar);
//                 }
//                 $updateData['avatar'] = $request->file('avatar')->store('avatars', 'public');
//             }

//             $user->update($updateData);

//             return response()->json([
//                 'status' => 'success',
//                 'message' => 'User updated successfully',
//                 'data' => [
//                     'user' => $user->fresh()->makeHidden(['password'])
//                 ]
//             ]);

//         } catch (ModelNotFoundException $e) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'User not found'
//             ], 404);
//         } catch (\Exception $e) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Update failed',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }

//     /**
//      * Remove the specified user
//      */
//     public function destroy(Request $request, $id): JsonResponse
//     {
//         try {
//             $authUser = $request->user();

//             // Users can only delete their own account unless they're admin
//             if ($authUser->id != $id && !$authUser->is_admin) {
//                 return response()->json([
//                     'status' => 'error',
//                     'message' => 'Unauthorized access'
//                 ], 403);
//             }

//             $user = User::findOrFail($id);

//             // Verify password for account deletion
//             $validator = Validator::make($request->all(), [
//                 'password' => 'required|string'
//             ]);

//             if ($validator->fails()) {
//                 return response()->json([
//                     'status' => 'error',
//                     'message' => 'Password confirmation required',
//                     'errors' => $validator->errors()
//                 ], 422);
//             }

//             if (!Hash::check($request->password, $user->password)) {
//                 return response()->json([
//                     'status' => 'error',
//                     'message' => 'Password is incorrect'
//                 ], 400);
//             }

//             // Delete user avatar if exists
//             if ($user->avatar) {
//                 \Storage::disk('public')->delete($user->avatar);
//             }

//             // Revoke all tokens
//             $user->tokens()->delete();

//             // Delete user (cascading will handle related data)
//             $user->delete();

//             return response()->json([
//                 'status' => 'success',
//                 'message' => 'User account deleted successfully'
//             ]);

//         } catch (ModelNotFoundException $e) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'User not found'
//             ], 404);
//         } catch (\Exception $e) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Deletion failed',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }

//     /**
//      * Get current authenticated user profile
//      */
//     public function profile(Request $request): JsonResponse
//     {
//         $user = $request->user()->load(['preferences']);

//         // Get user statistics
//         $stats = [
//             'total_notes' => $user->notes()->where('is_trashed', false)->count(),
//             'favorite_notes' => $user->notes()->where('is_favorite', true)->where('is_trashed', false)->count(),
//             'categories_count' => $user->categories()->count(),
//             'tags_count' => $user->tags()->count(),
//             'recent_notes' => $user->notes()
//                 ->where('is_trashed', false)
//                 ->orderBy('updated_at', 'desc')
//                 ->limit(5)
//                 ->get(['id', 'title', 'updated_at'])
//         ];

//         return response()->json([
//             'status' => 'success',
//             'data' => [
//                 'user' => $user->makeHidden(['password']),
//                 'stats' => $stats
//             ]
//         ]);
//     }

//     /**
//      * Update user profile (separate from main update for easier frontend handling)
//      */
//     public function updateProfile(Request $request): JsonResponse
//     {
//         $user = $request->user();

//         $validator = Validator::make($request->all(), [
//             'name' => 'sometimes|required|string|max:255|min:2',
//             'email' => 'sometimes|required|string|email|max:255|unique:users,email,' . $user->id,
//             'avatar' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048'
//         ]);

//         if ($validator->fails()) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Validation failed',
//                 'errors' => $validator->errors()
//             ], 422);
//         }

//         try {
//             $updateData = [];

//             if ($request->has('name')) {
//                 $updateData['name'] = $request->name;
//             }

//             if ($request->has('email')) {
//                 $updateData['email'] = $request->email;
//             }

//             if ($request->hasFile('avatar')) {
//                 // Delete old avatar
//                 if ($user->avatar) {
//                     \Storage::disk('public')->delete($user->avatar);
//                 }
//                 $updateData['avatar'] = $request->file('avatar')->store('avatars', 'public');
//             }

//             $user->update($updateData);

//             return response()->json([
//                 'status' => 'success',
//                 'message' => 'Profile updated successfully',
//                 'data' => [
//                     'user' => $user->fresh()->makeHidden(['password'])
//                 ]
//             ]);

//         } catch (\Exception $e) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Profile update failed',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }

//     /**
//      * Change user password
//      */
//     public function changePassword(Request $request): JsonResponse
//     {
//         $user = $request->user();

//         $validator = Validator::make($request->all(), [
//             'current_password' => 'required|string',
//             'password' => [
//                 'required',
//                 'confirmed',
//                 Password::min(8)
//                     ->letters()
//                     ->mixedCase()
//                     ->numbers()
//                     ->symbols()
//             ]
//         ]);

//         if ($validator->fails()) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Validation failed',
//                 'errors' => $validator->errors()
//             ], 422);
//         }

//         if (!Hash::check($request->current_password, $user->password)) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Current password is incorrect'
//             ], 400);
//         }

//         try {
//             $user->update([
//                 'password' => Hash::make($request->password)
//             ]);

//             // Optionally revoke all other tokens except current
//             // $user->tokens()->where('id', '!=', $request->user()->currentAccessToken()->id)->delete();

//             return response()->json([
//                 'status' => 'success',
//                 'message' => 'Password changed successfully'
//             ]);

//         } catch (\Exception $e) {
//             return response()->json([
//                 'status' => 'error',
//                 'message' => 'Password change failed',
//                 'error' => $e->getMessage()
//             ], 500);
//         }
//     }
// }
