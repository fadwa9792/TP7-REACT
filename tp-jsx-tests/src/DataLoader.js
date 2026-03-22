function DataLoader({ render }) {
  const data = ['Ismail', 'Fadima', 'asma'];

  return <div>{render(data)}</div>;
}

export default DataLoader;