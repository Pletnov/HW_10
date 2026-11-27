// Показує помилку і кнопку повторного завантаження
function StatusMessage({ error, onRetry }) {
    if (!error) {
      return null;
    }
    return (
    <article className="notice notice-error" role="alert">
    <p>⚠️ {error}</p>
    <button type="button" className="secondary outline" onClick={onRetry}>
            Спробувати ще раз
    </button>
    </article>
    );
}
   
export default StatusMessage;