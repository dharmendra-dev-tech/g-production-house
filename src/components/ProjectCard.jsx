export default function ProjectCard({ title, image }) {
    return (
      <div className="shadow-lg rounded-xl overflow-hidden">
        <img src={image} alt={title} className="w-full h-60 object-cover"/>
        <h3 className="p-4 font-bold">{title}</h3>
      </div>
    );
  }