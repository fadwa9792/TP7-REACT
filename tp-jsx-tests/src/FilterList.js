function FilterList({ data, render }) {
  const filtered = data.filter((item) => item.startsWith('A'));

  return <div>{render(filtered)}</div>;
}

export default FilterList;