import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const data = [
  { mes: 'Enero', ventas: 200 },
  { mes: 'Febrero', ventas: 350 },
  { mes: 'Marzo', ventas: 550 },
  { mes: 'Abril', ventas: 900 },
  { mes: 'Mayo', ventas: 230 },
  { mes: 'Junio', ventas: 100 },
  { mes: 'Julio', ventas: 700 },
  { mes: 'Agosto', ventas: 190 },
  { mes: 'Septiembre', ventas: 700 },
  { mes: 'Octubre', ventas: 410 },
  { mes: 'Noviembre', ventas: 20 },
  { mes: 'Diciembre', ventas: 300 },
];

const SimpleBarChart = () => {
  return (
    
        <BarChart
          style={{ width: '100%', maxWidth: '400px', maxHeight: '50vh', aspectRatio: 1.618 }}
          responsive 
          data={data}
          margin={{
            top: 5,
            right: 5,
            left: -20,
            bottom: 5,
          }}
        >
          <CartesianGrid />
          <XAxis dataKey="mes" />
          <YAxis width="auto"/>
          <Tooltip />
          <Legend />1
          <Bar dataKey="ventas" radius={[10, 10, 0, 0]} fill="#ff8042">
          </Bar>
        </BarChart>
  
  );
};

export default SimpleBarChart;
