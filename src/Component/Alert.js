import React from "react";

function Alert(props) {
  return (
    <div className="d-flex justify-content-center" style={{ minHeight: "100px" }}>
      {props.alert && (
        <div
          className={`alert alert-${props.alert.type} text-center`}
          role="alert"
          style={{ width: "fit-content" }}
        >
          <strong>{props.alert.type} :</strong> {props.alert.msg}
        </div>
      )}
    </div>
  );
}

export default Alert;