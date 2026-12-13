const skills = [
  "Python",
  "C++",
  "C",
  "Machine Learning",
  "Data Analytics",
  "Statistical Modeling",
  "Data Visualization",
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">
          About Me
        </h2>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-6">
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              I'm a Mathematical Science undergrad turned Computer Science Master's 
              graduate, specializing in machine learning and data analytics. I currently work as a market maker at DS Market Solutions, looking to further my career as a quantitative trader/researcher.
            </p>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              On the side, I have a strong passion for soccer analytics.
              Having played competitive soccer at the semi-pro and university level 
              in Canada, I bring a unique perspective to sports analytics. I understand 
              the game from a player's viewpoint and combine that with technical skills 
              to extract meaningful insights from data.
            </p>
            <p className="font-body text-lg text-muted-foreground leading-relaxed">
              This website is a collection of my projects and research in both my professional and personal interests. Feel free to check out my blog or anything else, and don't hesitate to reach out if you want to discuss any of my work or potential collaborations!
            </p>
          </div>
          <div>
            <h3 className="font-heading text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Skills & Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-accent text-accent-foreground text-sm font-heading font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
