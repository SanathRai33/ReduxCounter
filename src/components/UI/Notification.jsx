import classes from "./Notification.module.css";

const Notification = ({ status, title, message }) => {
  let cssClasses = classes.notification;

  if (status === "error") {
    cssClasses = `${classes.notification} ${classes.error}`;
  }
  if (status === "success") {
    cssClasses = `${classes.notification} ${classes.success}`;
  }

  return (
    <section className={cssClasses}>
      <h2>{title}</h2>
      <p>{message}</p>
    </section>
  );
};

export default Notification;