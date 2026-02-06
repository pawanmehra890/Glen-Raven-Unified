import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export type AccordionDataItem = {
  key: string;
  value: string | number | React.ReactNode;
};

export type AccordionItemType = {
  title: string;
  data?: AccordionDataItem[]; // Array of key-value pairs
  customContent?: React.ReactNode; // For custom content like tables
};

export type ProductAccordionProps = {
  items: AccordionItemType[];
  defaultOpen?: string; // Title of the item to open by default
};

const ProductAccordion: React.FC<ProductAccordionProps> = ({
  items,
  defaultOpen,
}) => {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultOpen}
      className="w-full"
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.title}
          value={item.title}
          className={`border rounded-[8px] mt-[12px] border-[#E4E4E7] ${
            index === 0 ? 'border-t' : ''
          }`}
        >
          <AccordionTrigger className="px-6 hover:no-underline text-[14px] font-medium text-[#3F3F46] data-[state=open]:bg-[#A1A1A13B]/23 ">
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 bg-[#A1A1A13B]/23">
            {/* Custom Content (like tables) */}
            {item.customContent && (
              <div className="w-full">{item.customContent}</div>
            )}

            {/* Key-Value Pairs in 2 Columns */}
            {item.data && !item.customContent && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {item.data.map(dataItem => (
                  <div key={dataItem.key} className="flex  gap-1">
                    <span className="text-[12px] font-semibold text-[#3F3F46]">
                      {dataItem.key}:
                    </span>
                    <span className="text-[14px] text-[#71717A]">
                      {dataItem.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default ProductAccordion;
