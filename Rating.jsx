export default function Rating({ rate = 0, count = 0 }) {
  const full = Math.round(rate);
  return (
    <span className="rating" title={`${rate} out of 5`}>
      <span aria-hidden="true" className="rating__stars">
        {"★".repeat(full)}
        <span className="rating__off">{"★".repeat(5 - full)}</span>
      </span>
      <span className="rating__count">
        {rate.toFixed(1)} ({count})
      </span>
    </span>
  );
}
