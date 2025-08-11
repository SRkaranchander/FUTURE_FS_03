export default function SkeletonCard(){
  return (
    <div className="border rounded-lg p-4">
      <div className="h-40 mb-3 skeleton rounded"></div>
      <div className="h-4 w-3/4 mb-2 skeleton rounded"></div>
      <div className="h-3 w-1/2 skeleton rounded"></div>
    </div>
  )
}