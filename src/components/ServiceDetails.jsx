import React from "react";
import ServiceDetailCard from "./ServiceDetailCard";
import PriceTable from "./PriceTable";
import ServiceGallery from "./ServiceGallery";
import ServiceFaq from "./ServiceFaq";

const ServiceDetails = ({ service }) => {
  const isCombos = service.name === "combos";

  return (
    <div>
      <ServiceDetailCard
        name={service.name.replace("_", " ")}
        img={service.img}
        description={service.description}
      />
      <PriceTable
        className="my-10"
        priceData={service.prices}
        isSMP={service.name === "smp"}
      />
      {!isCombos && <ServiceGallery service={service.name} />}
      {!isCombos && <ServiceFaq service={service.name} />}
    </div>
  );
};

export default ServiceDetails;
