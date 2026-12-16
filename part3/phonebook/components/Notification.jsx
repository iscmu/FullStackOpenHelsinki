const Notification = ({ message }) => {

  if (message === null) {
    return null
  }
  if (message.includes("server")) {
    return (
        <div className="error">
            {message}
        </div>
    )
  }
  return (
    <div className="update">
      {message}
    </div>
  )
}

export default Notification