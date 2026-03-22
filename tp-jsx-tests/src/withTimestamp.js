function withTimestamp(WrappedComponent) {
  return function EnhancedComponent(props) {
    const now = new Date().toLocaleTimeString();

    return (
      <div>
        <p>Heure : {now}</p>
        <WrappedComponent {...props} />
      </div>
    );
  };
}

export default withTimestamp;