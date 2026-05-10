import EmptyState from '@/Components/ui/EmptyState';
import Pagination from '@/Components/data/Pagination';

/**
 * DataTable Component
 * Reusable table with consistent styling, empty state, and pagination.
 * 
 * @param {Array} columns - Column definitions [{key, label, render?, className?}]
 * @param {Array} data - Row data array
 * @param {Object} pagination - Laravel pagination object (optional)
 * @param {string} emptyTitle - Title when no data
 * @param {string} emptyDescription - Description when no data
 * @param {React.ReactNode} emptyAction - Action button for empty state
 * @param {number} startIndex - Starting row number for numbered rows
 */
export default function DataTable({
    columns = [],
    data = [],
    pagination,
    emptyTitle = 'Tidak ada data',
    emptyDescription,
    emptyAction,
    rowKey = 'id',
    startIndex,
    className = '',
}) {
    // Calculate start index from pagination if provided
    const baseIndex = startIndex ?? (pagination ? (pagination.current_page - 1) * pagination.per_page : 0);

    if (data.length === 0) {
        return (
            <EmptyState
                title={emptyTitle}
                description={emptyDescription}
                action={emptyAction}
            />
        );
    }

    return (
        <div className={className}>
            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            {columns.map((col, i) => (
                                <th key={col.key || i} className={col.headerClassName || ''}>
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, rowIndex) => (
                            <tr key={row[rowKey] || rowIndex}>
                                {columns.map((col, colIndex) => (
                                    <td key={col.key || colIndex} className={col.className || ''}>
                                        {col.render
                                            ? col.render(row, baseIndex + rowIndex)
                                            : row[col.key]
                                        }
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {pagination && pagination.links && pagination.links.length > 3 && (
                <Pagination links={pagination.links} className="mt-5" />
            )}
        </div>
    );
}
