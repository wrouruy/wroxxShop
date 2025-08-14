export default function GenStars({ amount }) {
  return (
    <div style={{ display: 'flex', gap: '4px' }}>
      {[0,1,2,3,4].map((i) => (
        <div key={i} style={{
            width: '25px',
            height: '25px',
            backgroundColor: i < amount ? '#D5B60A' : '#898989',
            clipPath: 'polygon(50% 2.45%, 61.8% 38.77%, 100% 38.77%, 69.1% 61.23%, 80.9% 97.55%, 50% 75.1%, 19.1% 97.55%, 30.9% 61.23%, 0% 38.77%, 38.2% 38.77%)'
        }}></div>
      ))}
    </div>
  );
}