function ErrorMessage({ message }) {
  return (
    <div className="error-box">
      <h3>Oops! Something went wrong</h3>
      <p>{message}</p>
      <button className="btn" onClick={() => window.location.reload()}>
        Try Again
      </button>
    </div>
  )
}

export default ErrorMessage
