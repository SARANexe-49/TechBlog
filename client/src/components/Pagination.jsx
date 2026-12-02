function Pagination(props) {
  const page = props.page;
  const totalPages = props.totalPages;

  // nothing to show when there is only one page
  if (totalPages <= 1) {
    return null;
  }

  // makes the list [1, 2, 3, ... totalPages]
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => props.onChange(page - 1)}>
        Prev
      </button>

      {pages.map((number) => (
        <button
          key={number}
          className={number === page ? 'active' : ''}
          onClick={() => props.onChange(number)}
        >
          {number}
        </button>
      ))}

      <button disabled={page === totalPages} onClick={() => props.onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}

export default Pagination;
