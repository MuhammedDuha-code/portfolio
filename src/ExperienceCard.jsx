export default function ExperienceCard({ title, description, duration, company }) {
    return (
        <div>
            <h2>{title}</h2>
            <p>{company}</p>
            <p>{duration}</p>
            <p>{description}</p>
        </div>
    );
}