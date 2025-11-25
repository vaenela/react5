export default function Error({ error }) {
return (
    <div className="flex justify-center items-center h-64">
      <div className="text-center">
        <p className="text-red-600 mb-4">API недоступен</p>
      </div>
    </div>
  )
}