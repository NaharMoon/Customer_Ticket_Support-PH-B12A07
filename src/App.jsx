import { Suspense, useState } from 'react';
import './App.css'
import Banner from './components/banner/Banner'
import MainContent from './components/MainContent/MainContent'
import Navbar from './components/NavBar/Navbar'
import Footer from './components/Footer/Footer';

const dataPromise = fetch('/data.json')
  .then(res => res.json());

function App() {
  const [dataArray, setDataArray] = useState([]);
  const [progressArray, setProgressArray] = useState([]);
  const [resolvedArray, setResolvedArray] = useState([]);



  const handleProgress = (data) => {
    console.log(data.id);
    setProgressArray([...progressArray, data]);
  }
  const handleResolved = (data) => {
    console.log(data.id);
    const filteredProgress = progressArray.filter(eachProgress => eachProgress.id !== data.id);
    setProgressArray(filteredProgress);
    setResolvedArray([...resolvedArray, data]);
  }
  const handleAfterResolved = (data) => {
    console.log(data.id);
    const filteredData = dataArray.filter(eachData => eachData.id !== data.id);
    setDataArray(filteredData);
    const filteredResolved = resolvedArray.filter(eachResolved => eachResolved.id !== data.id);
    setResolvedArray(filteredResolved);
  }

  return (
    <>
      <div className='bg-gray-100'>
        <Navbar></Navbar>
        <div className='max-w-[1400px] mx-auto px-7 '>
          <Banner
            progressArray={progressArray}
            resolvedArray={resolvedArray}
          >
          </Banner>
          <Suspense fallback={'Loading...'}>
            <MainContent
              dataPromise={dataPromise}
              handleProgress={handleProgress}
              progressArray={progressArray}
              handleResolved={handleResolved}
              resolvedArray={resolvedArray}
              handleAfterResolved={handleAfterResolved}
            >
            </MainContent>
          </Suspense>
        </div>
        <Footer></Footer>
      </div>
    </>
  )
}

export default App
