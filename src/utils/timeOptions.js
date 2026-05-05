export default {
    shortcuts: [
      {
        text: "today",
        value() {
          const end = new Date();
          const start = new Date();
          start.setTime(
            new Date(
              new Date().getFullYear(),
              new Date().getMonth(),
              new Date().getDate()
            )
          );
          return [start, end];
        },
      },
      {
        text: "yesterday",
        value() {
          const end = new Date();
          const start = new Date();
          start.setTime(
            start.setTime(
              new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                new Date().getDate() - 1
              )
            )
          );
          end.setTime(
            end.setTime(
              new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                new Date().getDate() - 1
              )
            )
          );
          return [start, end];

        },
      },
      {
        text: "last7days",
        value() {
          const end = new Date();
          const start = new Date();
          start.setTime(
            start.setTime(
              new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                new Date().getDate() - 6
              )
            )
          );
          return [start, end];
        },
      },
      {
        text: "last30days",
        value() {
          const end = new Date();
          const start = new Date();
          start.setTime(
            start.setTime(
              new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                new Date().getDate() - 29
              )
            )
          );
          return [start, end];
        },
      },
	  {
	    text: "lastMonth",
	    value() {
	      const end = new Date();
	      const start = new Date();
	  	const day = new Date(start.getFullYear(), start.getMonth(), 0).getDate();
	      start.setTime(
	        start.setTime(
	          new Date(new Date().getFullYear(), new Date().getMonth()-1, 1)
	        )
	      );
	  	end.setTime(
	  	  end.setTime(
	  	    new Date(new Date().getFullYear(), new Date().getMonth()-1, day)
	  	  )
	  	);
	      return [start, end];
	    },
	  },
      {
        text: "month",
        value() {
          const end = new Date();
          const start = new Date();
          start.setTime(
            start.setTime(
              new Date(new Date().getFullYear(), new Date().getMonth(), 1)
            )
          );
          return [start, end];
        },
      },

      {
        text: "year",
        value() {
          const end = new Date();
          const start = new Date();
          start.setTime(start.setTime(new Date(new Date().getFullYear(), 0, 1)));
          return [start, end];
        },
      },
    ],
  };
