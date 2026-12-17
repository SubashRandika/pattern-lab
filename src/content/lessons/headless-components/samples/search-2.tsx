import { CitySearch } from './search-1'

// The library has no prop for any of this, so the staff tool reaches into its markup.
const overrides = `
  .staff .city-search .field { all: unset !important; }
  .staff .city-search > ul li i { display: none !important; }
  .staff .city-search > ul li { padding: 2px 4px !important; border-radius: 0 !important; }
`

export function StaffSearch() {
  return <div className="staff"><style>{overrides}</style><CitySearch /></div>
}
