import React, {
  useState,
  useEffect,
  useContext,
  useCallback,
  useRef,
} from "react";
import { JsAndCArray } from "../../lib/arrayGenerators/ArrayGenerator";
import style from "../../styles/WAsmTester.module.css";

interface SorterProps {
  generatedList: JsAndCArray | undefined;
  onSortClick: () => void;
  sortedListSample: number[] | undefined;
  waitingForSort: boolean;
}
const Sorter: React.FunctionComponent<SorterProps> = ({
  generatedList,
  onSortClick,
  sortedListSample,
  waitingForSort,
}) => {
  return (
    <>
      <h2 className={style.subtitle}>2. Sort the List:</h2>
      <div className={style.buttonSamplePair}>
        <div className={style.buttonAndIndicator}>
          <button
            disabled={generatedList === undefined || waitingForSort}
            onClick={generatedList === undefined ? () => {} : onSortClick}
            // style={{width:'100%'}}
          >
            {waitingForSort ? "Sorting..." : "Sort"}
          </button>
          {waitingForSort && (
            <div className={style.runningIndicator}>
              <div className={style.spinner} />
              Sorting list...
            </div>
          )}
        </div>
        <div className={style.listSample}>
          {sortedListSample ? (
            sortedListSample.map((val: number, index: number) => {
              return (
                <span key={index}>
                  {val.toLocaleString("en", {
                    useGrouping: false,
                    maximumFractionDigits: 2,
                  })}{" "}
                  {index >= sortedListSample.length - 1 ? "" : ","}
                </span>
              );
            })
          ) : (
            <> </>
          )}
        </div>
      </div>
    </>
  );
};
export default Sorter;
