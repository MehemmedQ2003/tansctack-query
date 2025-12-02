import { useQuery } from '@tanstack/react-query'

function Todos() {
  const { data, isPending, error } = useQuery({
    queryKey: ['products', 'https://api.grelo.az/store/products'],
    queryFn: ({ queryKey }) =>
      fetch(queryKey[1]).then(r => r.json()),
  })

  if (isPending) return <span>Loading...</span>
  if (error) return <span>{error}!</span>

  return (
    <ul>
      {data.results.map(t => (
        <li key={t.id}>{t.name}</li>
      ))}
    </ul>
  )
}

export default Todos