import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";

const Home = () => {
  
  return (
    <>
      <div>
        <h1 className="text-center">Welcome to the Dev Event Hub!</h1>
        <p className="text-center mt-5">Hackathon, Meetups, and Conferences, All in one place.</p>
        <ExploreBtn />  
      </div>          

      <div className="mt-10 space-y-5">
        <h2 className="text-2xl font-bold">Featured Events</h2>

        <ul className="events">
          {events.map((event) => (
            <li key={event.slug}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>

      </div> 

    </>
  )
}

export default Home