"use client";

const PRIMARY = "#0066CC";

export default function PageHeader({
  title,
  description,
  icon: Icon,
  action,
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-4">
        {Icon && (
          <div
            className="p-3 bg-white rounded-xl shadow-sm border border-gray-100"
          >
            <Icon className="w-6 h-6" style={{ color: PRIMARY }} />
          </div>
        )}

        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-gray-500">
            {description}
          </p>
        </div>
      </div>

      {action && <div>{action}</div>}
    </div>
  );
}
