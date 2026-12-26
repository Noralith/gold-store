import { useParams } from 'react-router-dom'

export default function PlaceholderPage({ title }) {
  const params = useParams()

  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-bold">
        {title}
      </h1>

      <p className="mt-4 text-gray-500">
        این صفحه در مراحل بعدی طراحی خواهد شد.
      </p>

      {Object.keys(params).length > 0 && (
        <p className="mt-2 text-gray-500">
          {Object.values(params).join(' / ')}
        </p>
      )}
    </section>
  )
}
