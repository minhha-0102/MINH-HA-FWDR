import objects from './data/objects.json';

const ObjectSection = () => (
  <div className="container text-center my-5">
    <h3>SHOULD WHO LEARN PROGRAMMING IN FPT APTECH?</h3>
    <div className="row mt-4">
      {objects.map(obj => (
        <div className="col-md-4" key={obj.id}>
          <img src={obj.image} alt={obj.title} className="img-fluid rounded-circle mb-3" style={{width: '200px', height: '200px', objectFit: 'cover'}}/>
          <h5 className="fw-bold">{obj.title}</h5>
          <p className="text-muted small">{obj.description}</p>
        </div>
      ))}
    </div>
  </div>
);
export default ObjectSection;