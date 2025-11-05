export default function ReplyList({ replies }) {
  if (!replies.length)
    return <p className="text-gray-500">No replies yet. Be the first!</p>;

  return (
    <div className="mt-4 space-y-3">
      {replies.map((r) => (
        <div
          key={r._id}
          className="bg-gray-100 p-3 rounded border border-gray-200"
        >
          <p>{r.content}</p>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(r.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
