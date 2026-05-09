import subjects from './data/subjects.json';

const SubjectSection = () => (
  <div className="container text-center my-5 bg-light p-4 rounded">
    <h3>WHAT IS THE COURSE PROGRAM?</h3>
    <div className="row mt-4 justify-content-center">
      {subjects.map(sub => (
        <div className="col-md-3" key={sub.id}>
          <div className="p-3 bg-white shadow-sm rounded-circle mx-auto mb-3" style={{width: '120px', height: '120px'}}>
             <img src={sub.image} alt={sub.subject} className="img-fluid pt-2"/>
          </div>
          <p className="text-muted small">{sub.description}</p>
        </div>
      ))}
    </div>
  </div>
);
export default SubjectSection;