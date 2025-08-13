<?php

namespace App\Http\Controllers\Api;

use App\Models\Note;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class NoteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        $notes = Note::where('user_id', auth()->id())->get();

        return response()->json([
            'success' => true,
            'data' => $notes
        ]);
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'content' => 'nullable|string',
                'category' => 'nullable|string|max:255',
            ]);

            // Check if user is authenticated
            if (!auth()->check()) {
                return response()->json([
                    'message' => 'Unauthorized. Please log in first.'
                ], 401);
            }

            $note = Note::create([
                'title' => $validated['title'],
                'content' => $validated['content'] ?? null,
                'user_id' => auth()->id(),
                'category' => $validated['category'] ?? null,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Note created successfully',
                'note' => $note
            ], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            // Handles validation errors
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            // Handles any other errors (DB, auth, etc.)
            return response()->json([
                'message' => 'Something went wrong',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    /**
     * Display the specified resource.
     */
    public function show(Note $note)
    {
        return response()->json($note);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Note $note)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'category' => 'string',
            'content' => 'string',
        ]);

        $note->update($validated);

        return response()->json([
            'message' => 'Note updated successfully',
            'note' => $note->fresh(),
            'success' => true,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $note = Note::where('id', $id)
            ->where('user_id', auth()->id())
            ->first();

        if (!$note) {
            return response()->json([
                'success' => false,
                'message' => 'Note not found or not authorized'
            ], 404);
        }

        $note->delete();

        return response()->json([
            'success' => true,
            'message' => 'Note deleted successfully'
        ]);
    }

}
