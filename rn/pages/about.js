import Head from 'next/head'

export default function About(){
  return (
    <>
      <Head><title>About • Royal Enfield</title></Head>
      <div className="container-box">
        <h1 className="text-3xl font-semibold mb-2">Achievements</h1>
        <p className="mb-4">This section showcases your certifications, patents, and heritage. Place high-res certificate images on the right and long-form descriptions on the left.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold">Certifications</h3>
            <p>Certificate 1: Advanced Motorcycle Engineering — Example Institute</p>
            <p className="mt-2">Certificate 2: Heritage Restoration Program — Example Academy</p>
          </div>
          <div>
            <img src="/assets/certificate-sample.jpg" alt="Certificate" className="rounded shadow" />
          </div>
        </div>
      </div>
    </>
  )
}