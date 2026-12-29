//import Empleadorow from "./Empleadorow";
import empleado01 from "../assets/empleado01.png";
import empleado02 from "../assets/empleado02.png";
import empleado03 from "../assets/empleado03.png";
let empleados = [
  {
    id: 1,
    fullName: "Laya Dueñas",
    title: "CEO",
    department: "Business",
    pic: empleado01,
  },
  {
    id: 2,
    fullName: "Astryd Vallés",
    title: "CMO",
    department: "Marketing",
    pic: empleado02,
  },
  {
    id: 3,
    fullName: "Shantell Meza",
    title: "CFO",
    department: "Business",
    pic: empleado03,
  },
  {
    id: 4,
    fullName: "Sergio Ocampo",
    title: "CTO",
    department: "Engineering",
    pic: "empleado04.png",
  },
  {
    id: 5,
    fullName: "Ares Jiménez",
    title: "Art Director",
    department: "Marketing",
    pic: "empleado05.png",
  },
  {
    id: 6,
    fullName: "Marta Pérez",
    title: "Frontend Dev",
    department: "Engineering",
    pic: "empleado06.png",
  },
  {
    id: 7,
    fullName: "Ellen Balderas",
    title: "Digital Strategist",
    department: "Marketing",
    pic: "empleado07.png",
  },
  {
    id: 8,
    fullName: "Cynthia Valentín",
    title: "Backend Dev",
    department: "Engineering",
    pic: "empleado08.png",
  },
  {
    id: 9,
    fullName: "Bernard Jung",
    title: "DevOps Engineer",
    department: "Engineering",
    pic: "empleado09.png",
  },
];

const Empleadolist = () => {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <ul className="list-unstyled border border-primary border-2 list-group">
        {empleados.map((empleado, index) => (
          <li
            className={`ms-3 list-group-item d-flex flex-column ${
              index === 0
                ? "border border-success border-2 rounded"
                : "border-bottom"
            }`}
            key={empleado.id}
          >
            {/* Nivel 1 (Arriba): Carteles superiores */}
            {index === 0 && (
              <span className="text-danger small fw-bold mb-1">
                EmpleadoAvatar
              </span>
            )}

            {empleado.id === 2 && (
              <span className="text-primary small fw-bold align-self-end mb-1">
                EmpleadoList
              </span>
            )}

            {/* Nivel 2 (Medio): Imagen a la izquierda y datos a la derecha */}
            <div className="d-flex align-items-center">
              <img
                className={`tamanoimagen me-3 ${
                  index === 0 ? "border border-danger border-2 rounded" : ""
                }`}
                src={empleado.pic}
                alt={empleado.fullName}
              />

              <div>
                <div className="fw-bold">{empleado.fullName}</div>
                <div className="text-muted small">
                  {empleado.title}{" "}
                  <span className="badge bg-info text-dark">
                    {empleado.department}
                  </span>
                </div>
              </div>
            </div>

            {/* Nivel 3 (Abajo): Cartel verde alineado a la derecha en el primer li */}
            {index === 0 && (
              <span className="text-success small fw-bold align-self-end mt-1">
                EmpleadoRow
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Empleadolist;
