export function Progress({ step, total }: { step: number; total: number }) {
  return (
    <div className="progress">
      <p><b>{step}</b> / {total}</p>
      <div role="progressbar" aria-label="문항 진행률"
        aria-valuenow={step} aria-valuemin={0} aria-valuemax={total}>
        <div style={{ width: `${step / total * 100}%` }} />
      </div>
    </div>
  );
}
