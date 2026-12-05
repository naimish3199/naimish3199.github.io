const Education = () => {
  const education = [
    {
      degree:
        "Bachelor of Science (BS) and Master of Science (MS) (Dual Degree)",
      school:
        "Indian Institute of Science Education and Research (IISER), Bhopal",
      period: "2018-2023",
      major: "Electrical Engineering and Computer Science (EECS)",
      minor: "Data Science and Engineering (DSE)",
      achievements: [
        "Achieved 10/10 SPI in Semester 10",
        "Research paper based on master's thesis published at QUATIC 2024",
      ],
    },
  ];


  return (
    <section id="education" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            data-testid="education-title"
          >
            Education
          </h2>
          <p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            data-testid="education-description"
          >
            My academic background
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Education */}
          <div>
            <div className="grid grid-cols-1 gap-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-background border border-border rounded-2xl p-8 hover-elevate"
                >
                  <div className="mb-4">
                    <h4
                      className="text-xl font-bold mb-2"
                      data-testid={`degree-${index}`}
                    >
                      {edu.degree}
                    </h4>
                    <div className="flex justify-between items-center mb-2">
                      <span
                        className="text-lg font-semibold text-primary"
                        data-testid={`school-${index}`}
                      >
                        {edu.school}
                      </span>
                      <span
                        className="text-muted-foreground"
                        data-testid={`period-${index}`}
                      >
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4 space-y-1">
                    <p
                      className="text-muted-foreground"
                      data-testid={`major-${index}`}
                    >
                      <span className="font-semibold">Major:</span> {edu.major}
                    </p>
                    <p
                      className="text-muted-foreground"
                      data-testid={`minor-${index}`}
                    >
                      <span className="font-semibold">Minor:</span> {edu.minor}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-semibold">Achievements:</h5>
                    <ul className="space-y-1">
                      {edu.achievements.map((achievement, achIndex) => (
                        <li
                          key={achIndex}
                          className="flex items-center text-sm text-muted-foreground"
                        >
                          <svg
                            className="w-4 h-4 text-primary mr-2"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span
                            data-testid={`achievement-${index}-${achIndex}`}
                          >
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
