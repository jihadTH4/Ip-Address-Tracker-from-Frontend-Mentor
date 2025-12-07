import React from "react";

const InfoDisplay = ({ ipData, loading, error }) => {
  if (loading) {
    return (
      <div className="absolute z-10 w-[87%] max-w-[1110px] left-1/2 -translate-x-1/2 top-[204px] sm:top-[200px] bg-white rounded-2xl shadow-xl p-6 sm:p-10 min-h-[160px] flex items-center justify-center">
        <p className="text-gray-400 text-lg">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="absolute z-10 w-[87%] max-w-[1110px] left-1/2 -translate-x-1/2 top-[204px] sm:top-[200px] bg-white rounded-2xl shadow-xl p-6 sm:p-10 min-h-[160px] flex items-center justify-center">
        <p className="text-red-500 text-lg text-center">{error}</p>
      </div>
    );
  }

  if (!ipData) return null;

  const InfoItem = ({ label, value }) => (
    <div className="flex flex-col items-center sm:items-start gap-1 sm:gap-3 px-4 sm:px-8 sm:border-r sm:border-gray-200 last:border-0 w-full sm:w-1/4">
      <h2 className="text-[10px] sm:text-xs font-bold tracking-[2px] text-gray-400 uppercase">
        {label}
      </h2>
      <p className="text-xl sm:text-2xl font-medium text-gray-950 text-center sm:text-left break-words w-full">
        {value || "-"}
      </p>
    </div>
  );

  return (
    <div className="absolute z-10 w-[87%] max-w-[1110px] left-1/2 -translate-x-1/2 top-[204px] sm:top-[200px] bg-white rounded-2xl shadow-xl py-6 sm:py-9 flex flex-col sm:flex-row gap-6 sm:gap-0">
      <InfoItem label="IP Address" value={ipData.ip} />
      <InfoItem
        label="Location"
        value={`${ipData.location.city}, ${ipData.location.region} ${ipData.location.postalCode}`}
      />
      <InfoItem label="Timezone" value={`UTC ${ipData.location.timezone}`} />
      <InfoItem label="ISP" value={ipData.isp} />
    </div>
  );
};

export default InfoDisplay;
