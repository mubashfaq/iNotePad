import { useContext } from "react";
import AlertContext from "../Context/AlertContext";

export default function Alert() {
  const { alert } = useContext(AlertContext);

  return (
    <div style={{ height: alert ? '50px' : '0px', overflow: 'hidden', transition: 'height 0.3s ease' }}>
      {alert && (
        <div className={`alert alert-${alert.type || "primary"} alert-dismissible fade show`} role="alert">
          <strong className="text-capitalize">{alert.type}</strong> : {alert.msg}
        </div>
      )}
    </div>
  );
}
