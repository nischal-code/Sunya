import ProjectCard from "./ProjectCard";
import { c_List, video } from "../assets/assets";

export default function Projects() {
  const cards = [
    {
      id: 1,
      image: c_List[0],
      video: video.video2,
      text: "This is Card 1",
    },
    {
      id: 2,
      image: c_List[1],
      video: video.video1,
      text: "This is Card 2",
    },
    {
      id: 3,
      image: c_List[2],
      video: video.video3,
      text: "This is Card 3",
    },
  ];

  return (
    <div className="flex gap-6 justify-center flex-wrap">
      {cards.map((card) => (
        <ProjectCard
          key={card.id}
          image={card.image}
          video={card.video}
          text={card.text}
        />
      ))}
    </div>
  );
}