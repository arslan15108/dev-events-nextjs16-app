import Image from "next/image";
import Link from "next/link";

interface Props {
    title: string;
    image: string;
    slug: string;
    date: string;
    time: string;
    location: string;
}

const EventCard = ({title, image, slug, date, time,location}: Props) => {
  return (
    <Link href={`/events/${slug}`} id="event-card">
      <Image src={image} alt={title} width={410} height={300} className="poster" />
      <div className="flex gap-2">
        <Image src="/icons/pin.svg" alt="Location Icon" width={14} height={14} />
        <p>{location}</p>
      </div>
      <h3 className="title">{title}</h3>
      <div className="datetime">
       <div>
          <Image src="/icons/calendar.svg" alt="Calendar Icon" width={14} height={14} />
          <span>{date}</span>
       </div>
       <div>
          <Image src="/icons/clock.svg" alt="Clock Icon" width={14} height={14} />
          <span>{time}</span>
       </div>
      </div>
    </Link>
  )
}

export default EventCard