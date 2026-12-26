import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { generateSummaries } from "../../utils/home";

function DetailsCharts({ counts }) {

    // Short axis labels so all four fit on mobile without truncation;
    // the full title still shows in the tooltip and summary cards.
    const data = generateSummaries(counts).map((item) => ({
      ...item,
      shortTitle: item.title.replace(/^تعداد /, ""),
    }));

    return (
      <div className="bg-white rounded-xl border-2 primary-border-color py-6 px-4 sm:ps-10 my-6 shadow-sm">
      <p className="font-IRANSansX text-zinc-900 font-bold text-lg">
        آمار کلی داشبورد
      </p>

      <div className="w-full h-[300px] sm:h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barCategoryGap="20%"
            margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
          >
            <Bar
              dataKey="value"
              fill="#0d9488"
              radius={[10, 10, 0, 0]}
            />

            <XAxis dataKey="shortTitle" interval={0} tickMargin={8} tick={{ fontSize: 12 }} />
            <YAxis width={40} tickMargin={6} tick={{ fontSize: 12 }} tickFormatter={(value) => Number(value).toLocaleString("fa-IR")} />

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