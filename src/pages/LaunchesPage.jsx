import React, { useEffect, useState } from 'react'
import SearchFilter from '../components/SearchFilter'
import Loading from '../components/Loading'
import Error from '../components/Error'
import LaunchCard from '../components/LaunchCard'

export default function LaunchesPage() {

  const [launches, setLaunches] = useState([])
  const [filteredLaunches, setFilteredLaunches] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    async function getData() {
      try {
        const resp = await fetch('https://api.spacexdata.com/v5/launches')
        const data = await resp.json()
        setLaunches(data);
        setFilteredLaunches(data)
        setStatus('success')
      } catch (err) {
        setStatus('error')
      }
    }
    getData()
  }, [])

  useEffect(() => {
    setFilteredLaunches(
      launches.filter(launch => {
        if (search && !launch.name.includes(search)) return false
        if (statusFilter === 'success') return launch.success
        if (statusFilter === 'failed') return launch.success === false
        if (statusFilter === 'upcoming') return launch.upcoming
        return true
      })
    )
  }, [search, statusFilter, launches])

  if (status === 'loading') return <Loading/>
  if (status === 'error') return <Error/>

  return (
    <div className="bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">SpaceX Launches</h1>
        </div>

        <SearchFilter 
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          resultsCount={filteredLaunches.length}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {
            filteredLaunches.map(launch => (
            <LaunchCard 
            key={launch.id}
            launch={launch}/>
          ))}
        </div>
      </div>
    </div>
  )
}
