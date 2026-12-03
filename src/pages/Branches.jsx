import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import BranchCard from '../components/BranchCard.jsx'
import { branches } from '../data/branches.js'

const provinceOptions = [...new Set(branches.map((branch) => branch.province))].map(
  (province) => ({ id: province.toLowerCase(), label: province }),
)

function Branches() {
  const [selectedProvinceId, setSelectedProvinceId] = useState('all')

  const visibleBranches =
    selectedProvinceId === 'all'
      ? branches
      : branches.filter((branch) => branch.province.toLowerCase() === selectedProvinceId)

  return (
    <section className="container py-5">
      <SectionHeading
        title="Our branches"
        subtitle="Find the Foam Coffee closest to you, from Baguio to Clark to Antipolo."
      />

      <CategoryFilter
        categories={provinceOptions}
        selectedCategoryId={selectedProvinceId}
        onSelectCategory={setSelectedProvinceId}
      />

      <div className="row g-4">
        {visibleBranches.map((branch) => (
          <div className="col-12 col-md-6 col-xl-3" key={branch.id}>
            <BranchCard branch={branch} showDirections />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Branches
