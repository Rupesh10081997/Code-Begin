import React from 'react';

function Alert(props) {
  return (
    props.alert && <div class={`alert theme-${props.alert.type} d-flex align-items-center`} role="alert">
      <div class="pe-3">
          <strong>{props.alert.type} :</strong> {props.alert.msg}
      </div>

      <button
          type="button"
          class="btn-close ms-auto"
          data-bs-dismiss="alert"
          aria-label="Close">
      </button>
  </div>
  );
}
export default Alert;