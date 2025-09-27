"use client";

import React from "react";

import { ResponsiveValue } from "@chakra-ui/react";
import { FormattedMessage } from "react-intl";

import {
  Table,
  TableContainer,
  Tbody,
  Tfoot,
  Th,
  Thead,
  Tr,
} from "@components";

interface Props extends Children {
  headers?: string[];
  withFooter?: boolean;
  data?: object;
  className?: string;
  variant?: ResponsiveValue<(string & {}) | "simple" | "striped" | "unstyled">;
}

const TableComponent: React.FC<Props> = (
  { headers, withFooter, className, children, variant },
) => {
  return (
    <TableContainer p="0" width="full" display={["none", "flex"]}>
      <Table
        variant={variant}
        colorScheme="blackAlpha"
        size="md"
        m="0"
        className={className}
      >
        <Thead>
          <Tr>
            {headers &&
              headers.map((text) => (
                <Th textTransform="capitalize" width="sm" key={text}>
                  <FormattedMessage id={text} />
                </Th>
              ))}
          </Tr>
        </Thead>
        <Tbody>{children}</Tbody>
        {withFooter && (
          <Tfoot>
            <Tr>
              {headers &&
                headers.map((text) => (
                  <Th textTransform="capitalize" key={text}>
                    <FormattedMessage id={text} />
                  </Th>
                ))}
            </Tr>
          </Tfoot>
        )}
      </Table>
    </TableContainer>
  );
};

export default TableComponent;
