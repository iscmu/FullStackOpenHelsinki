const Notification = ({ message }) => {

  if (message === null) {
    return null
  }
  if (!message.includes("Added") && !message.includes("Updated")) {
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