import ServerCard from './ServerCard';

export default function ServerList({ datos }) {
  return (
    <div className="server-list">
      {datos.map((servidor) => (
        <ServerCard 
          key={servidor.id}
          info={servidor}
        />
      ))}
    </div>
  );
}