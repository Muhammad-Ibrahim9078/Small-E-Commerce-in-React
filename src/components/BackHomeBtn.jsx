import { Link } from 'react-router-dom'

function BackHomeBtn() {
  return (
    <div className='flex justify-end mb-[50px]'>
      <Link to={'/dashboard'} className="bg-green-400 hover:bg-green-600 text-white px-4 py-2 rounded">Back to Dashboard Page</Link>
    </div>
  )
}

export default BackHomeBtn
