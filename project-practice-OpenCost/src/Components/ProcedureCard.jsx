import MockDataHospitalX from '../MockData/MockDataHospitalX.json';


const ProcedureCard = (props) => {


    return (
        <>
            <section className="card">

                <div className="icon">
                    🏥
                </div>

                <div className="content">
                    <div className="top">
                        <div>
                            <h3>{props.hospitalName}</h3>
                            <p className="distance">{props.distance} miles</p>
                        </div>

                        <div className="right">
                            <span className="price">${props.price}</span>
                            <button>View Details</button>
                        </div>
                    </div>
                    <hr />
                    <p className="exam-name">{props.examName}</p>

                    <p className="details">
                        {props.details}
                    </p>

                </div>

            </section>
        </>
    );

};


export default ProcedureCard;