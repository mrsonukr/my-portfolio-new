import React from 'react'
import { Search, X } from 'lucide-react'
import JellyRadio from '../JellyRadio'

const Filter = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories,
  className = ""
}) => {
  return (
    <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 ${className}`}>
      {/* Search Bar */}
      <div className='w-full sm:w-96 sm:flex-shrink-0'>
        <div className='flex items-center gap-2 bg-gray-800 rounded-full px-4 py-2'>
          <Search className='w-4 h-4 text-gray-400' />
          <input
            type='text'
            placeholder='Search products...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='bg-transparent text-white placeholder-gray-400 focus:outline-none flex-1'
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className='text-gray-400 hover:text-white hover:bg-gray-700 rounded-full p-1 transition-colors duration-200'
            >
              <X className='w-4 h-4' />
            </button>
          )}
        </div>
      </div>

      {/* Category Filters */}
      <div className='w-full sm:flex-1 flex sm:justify-end overflow-x-auto scrollbar-hide'>
        <JellyRadio
          items={categories}
          value={selectedCategory}
          onChange={(v) => setSelectedCategory(v)}
          chipColor="#171717"
          activeColor="var(--primary)"
          textColor="#d4d4d4"
          activeTextColor="var(--on-primary)"
          size="md"
          gap={8}
          radius={18}
          ariaLabel="Project categories"
        />
      </div>
    </div>
  )
}

export default Filter
