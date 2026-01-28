export default function Home() {
  return (
    <div style={{
      backgroundImage: 'url(https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&h=600&fit=crop)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)'
      }} />
      <div style={{
        textAlign: 'center',
        color: 'white',
        zIndex: 1,
        position: 'relative'
      }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '20px', textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
          Welcome to Sports Booking
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '30px', textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}>
          Book slots for your favorite indoor and outdoor sports!
        </p>
      </div>
    </div>
  );
}