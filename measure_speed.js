
const start = performance.now();
fetch('http://localhost:3000')
  .then(res => res.text())
  .then(() => {
    const end = performance.now();
    console.log(`Total Load Time: ${(end - start).toFixed(2)}ms`);
  })
  .catch(err => console.error(err));
