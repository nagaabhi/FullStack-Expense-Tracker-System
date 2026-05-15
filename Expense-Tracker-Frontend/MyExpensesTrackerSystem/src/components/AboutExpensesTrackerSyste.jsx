function AboutExpensesTrackerSystem() {

  const features = [
    "Add New Expenses",
    "Delete Expenses",
    "Search Expenses",
    "Filter By Category",
    "Filter By Payment Method",
    "Filter By Status",
    "Responsive UI Design",
    "Toast Notifications",
    "Category Management",
    "Expense Tracking Dashboard",
    "REST API Integration",
    "MySQL Database Integration",
    "Spring Boot Backend",
    "React Frontend",
    "Tailwind CSS Styling",
    "Context API State Management"
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50 py-10 px-4">

      <div
        className="max-w-6xl mx-auto bg-white rounded-3xl
                   shadow-xl border border-gray-200
                   overflow-hidden"
      >

        {/* Hero Section */}
        <div
          className="bg-linear-to-r from-blue-500 to-indigo-600
                     text-white p-8 md:p-12"
        >

          <h1
            className="text-3xl md:text-5xl font-bold
                       leading-tight"
          >
            Expense Tracker System
          </h1>

          <p
            className="mt-4 text-sm md:text-lg
                       text-blue-100 leading-7"
          >
            A modern full stack expense management application
            developed using React, Spring Boot and MySQL.
            This application helps users track, manage and
            organize their daily expenses efficiently with
            advanced filtering, searching and responsive UI.
          </p>

        </div>

        {/* About Section */}
        <div className="p-6 md:p-10">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Left Side */}
            <div>

              <h2
                className="text-2xl font-bold text-gray-800 mb-5"
              >
                About The Project
              </h2>

              <p
                className="text-gray-600 leading-8 text-justify"
              >
                Expense Tracker System is a full stack web
                application designed to simplify personal
                expense management. Users can create expense
                categories, add expenses, manage payments,
                filter data and track spending activities.
                The application follows modern frontend and
                backend architecture using REST APIs and
                database relationships.
              </p>

              {/* Technologies */}
              <div className="mt-8">

                <h3
                  className="text-xl font-semibold text-gray-800 mb-4"
                >
                  Technologies Used
                </h3>

                <div className="flex flex-wrap gap-3">

                  <span
                    className="bg-blue-100 text-blue-600
                               px-4 py-2 rounded-full
                               font-medium"
                  >
                    React JS
                  </span>

                  <span
                    className="bg-green-100 text-green-600
                               px-4 py-2 rounded-full
                               font-medium"
                  >
                    Spring Boot
                  </span>

                  <span
                    className="bg-orange-100 text-orange-600
                               px-4 py-2 rounded-full
                               font-medium"
                  >
                    MySQL
                  </span>

                  <span
                    className="bg-purple-100 text-purple-600
                               px-4 py-2 rounded-full
                               font-medium"
                  >
                    Tailwind CSS
                  </span>

                  <span
                    className="bg-pink-100 text-pink-600
                               px-4 py-2 rounded-full
                               font-medium"
                  >
                    REST APIs
                  </span>

                  <span
                    className="bg-red-100 text-red-600
                               px-4 py-2 rounded-full
                               font-medium"
                  >
                    Context API
                  </span>

                </div>

              </div>

            </div>

            {/* Right Side */}
            <div>

              <h2
                className="text-2xl font-bold text-gray-800 mb-5"
              >
                Features Implemented
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {
                  features.map((feature, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 border border-gray-200
                                 rounded-2xl p-4
                                 hover:shadow-lg
                                 hover:-translate-y-1
                                 transition duration-300"
                    >

                      <div className="flex items-center gap-3">

                        <div
                          className="w-10 h-10 rounded-full
                                     bg-blue-100 text-blue-600
                                     flex items-center justify-center
                                     font-bold"
                        >
                          ✓
                        </div>

                        <p
                          className="text-gray-700 font-medium"
                        >
                          {feature}
                        </p>

                      </div>

                    </div>
                  ))
                }

              </div>

            </div>

          </div>

        </div>

        {/* Footer */}
        <div
          className="bg-gray-100 px-6 py-5
                     text-center border-t"
        >

          <p
            className="text-gray-600 text-sm md:text-base"
          >
            Built using React, Spring Boot and MySQL with
            responsive UI and modern full stack architecture.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AboutExpensesTrackerSystem;