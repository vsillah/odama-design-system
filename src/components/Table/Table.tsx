import React from 'react'

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children: React.ReactNode
  alternatingRows?: boolean
}

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ children, alternatingRows = false, className = '', ...props }, ref) => {
    return (
      <div className="w-full overflow-x-auto">
        <table
          ref={ref}
          className={`w-full ${alternatingRows ? '[&_tbody_tr:nth-child(even)]:bg-grey-50' : ''} ${className}`}
          {...props}
        >
          {children}
        </table>
      </div>
    )
  }
)

Table.displayName = 'Table'

export const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <thead ref={ref} className={className} {...props}>
        {children}
      </thead>
    )
  }
)

TableHeader.displayName = 'TableHeader'

export const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <tbody ref={ref} className={className} {...props}>
        {children}
      </tbody>
    )
  }
)

TableBody.displayName = 'TableBody'

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean
}

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ selected = false, children, className = '', ...props }, ref) => {
    return (
      <tr
        ref={ref}
        className={`
          bg-white border-b border-grey-300 transition-colors duration-fast
          hover:bg-grey-100
          ${selected ? 'bg-[#E3F2FD] border-l-[3px] border-l-info' : ''}
          ${className}
        `}
        {...props}
      >
        {children}
      </tr>
    )
  }
)

TableRow.displayName = 'TableRow'

export const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <th
        ref={ref}
        className={`
          bg-grey-100 text-black font-semibold text-body-small text-left
          px-16 py-12 border-b-2 border-grey-300
          ${className}
        `}
        {...props}
      >
        {children}
      </th>
    )
  }
)

TableHead.displayName = 'TableHead'

export const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <td
        ref={ref}
        className={`text-body-small text-black px-16 py-12 ${className}`}
        {...props}
      >
        {children}
      </td>
    )
  }
)

TableCell.displayName = 'TableCell'
