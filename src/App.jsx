import Card from './components/Card'

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png",
    company: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/0a/06/60/0a06600cc3cedeb49280b54114c88ce6.jpg",
    company: "Amazon",
    datePosted: "2 weeks ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCvh-j7HsTHJ8ZckknAoiZMx9VcFmsFkv72g&s",
    company: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNbpIfA-_GwTVZBVlpCvdIcLVOsCxn4BmqHA&s",
    company: "Meta",
    datePosted: "1 week ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$72/hour",
    location: "Gurgaon, India"
  },
  {
    brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    company: "Netflix",
    datePosted: "4 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hour",
    location: "Los Angeles, USA"
  },
  {
    brandLogo: "https://cdn.vectorstock.com/i/1000v/15/67/windows-microsoft-symbol-brand-logo-blue-design-vector-46421567.jpg",
    company: "Microsoft",
    datePosted: "10 days ago",
    post: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://www.researchgate.net/publication/349493132/figure/fig4/AS:11431281085420770@1663768886900/The-logo-of-Tesla-Inc.png",
    company: "Tesla",
    datePosted: "3 weeks ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$68/hour",
    location: "Palo Alto, USA"
  },
  {
    brandLogo: "https://yt3.googleusercontent.com/bzfSPK4sJdmgSMlkfa28SE4qq-tuuVRH3tUrBheJCaPs1wpFSBO6yuMDfs-71KpWxl8SH2rDoQ=s900-c-k-c0x00ffffff-no-rj",
    company: "NVIDIA",
    datePosted: "2 days ago",
    post: "Computer Vision Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://blog.adobe.com/en/publish/2020/05/28/media_1d87bf78b1ce19defbef0c7858b4df696215a4048.png?width=750&format=png&optimize=medium",
    company: "Adobe",
    datePosted: "6 weeks ago",
    post: "Frontend Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/42/1/open-ai-logo-png_seeklogo-428036.png",
    company: "OpenAI",
    datePosted: "5 weeks ago",
    post: "Prompt Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Remote"
  }
];

console.log(jobOpenings);

return (
  <div className="parent">
    {jobOpenings.map((elem, idx) => (
      <div key={idx}>
        <Card
          company={elem.company}
          brandLogo={elem.brandLogo}
          datePosted={elem.datePosted}
          post={elem.post}
          tag1={elem.tag1}
          tag2={elem.tag2}
          pay={elem.pay}
          location={elem.location}
        />
      </div>
    ))}
  </div>
);
}

export default App
