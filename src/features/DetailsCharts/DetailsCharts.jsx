import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { generateSummaries } from "../../utils/home";

function DetailsCharts({ counts }) {

    const data = generateSummaries(counts);

    return (
      <div className="bg-white rounded-xl border-2 primary-border-color py-6 px-4 sm:pr-10 my-6 shadow-sm">
      <p className="font-IRANSansX text-zinc-900 font-bold text-lg">
        آمار کلی داشبورد
      </p>

      <div className="w-full h-[300px] sm:h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            width={80}
            height={40}
            barCategoryGap="20%"
          >
            <Bar
              dataKey="value"
              fill="#0d9488"
              radius={[10, 10, 0, 0]}
            />

            <XAxis dataKey="title" />
            <YAxis tickMargin={10}/>

            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
              
                const { title, value } = payload[0].payload;
              
                return (
                  <div className="bg-white border primary-border-color rounded-lg px-4 py-3 shadow-lg">
                    <p className="font-IRANSansX text-sm text-zinc-700">
                      {title}:{" "}
                      <span className="font-bold text-zinc-900">
                        {Number(value).toLocaleString('fa-IR')}
                      </span>
                    </p>
                  </div>
                );
              }}
          />

          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
    )
}

export default DetailsCharts