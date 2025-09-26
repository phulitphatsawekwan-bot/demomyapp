import React, { useState } from "react";
import {
    Box,
    Button,
    TextField,
    Menu,
    MenuItem,
    Typography,
    InputAdornment,
    Select,
    FormControl
} from "@mui/material";
import {
    DataGridPremium,
    GridToolbar,
} from "@mui/x-data-grid-premium";
import TuneTwoToneIcon from '@mui/icons-material/TuneTwoTone';
import AddIcon from '@mui/icons-material/Add';
import { useTheme } from "@mui/material/styles";
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import Pagination from '@mui/material/Pagination';

interface AccessLevel {
    id: number;
    accessLevelName: string;
    accessSchedule: string;
    accessPoint: string;
}

export default function AccessLevelTable() {
    const [rows, setRows] = useState<AccessLevel[]>([
        { id: 1, accessLevelName: "Hybiot 2 Floor", accessSchedule: "All-Day Tempalte", accessPoint: "Access Level 9050111111ABCFAAA Door 1  ,  Access Level 9050111111ABCFAAA Door 2" },
        { id: 2, accessLevelName: "Hybiot 1 Floor", accessSchedule: "All-Day Tempalte", accessPoint: "Access Level 9050111111ABCFAAA Door 1  ,  Access Level 9050111111ABCFAAA Door 7" },
        { id: 3, accessLevelName: "Hybiot 3 Floor", accessSchedule: "All-Day Tempalte", accessPoint: "Access Level 9050111111ABCFAAA Door 5  ,  Access Level 9050111111ABCFAAA Door 2" },
        { id: 4, accessLevelName: "Hybiot 2 Floor", accessSchedule: "All-Day Tempalte", accessPoint: "Access Level 9050111111ABCFAAA Door 1  ,  Access Level 9050111111ABCFAAA Door 2" },
        { id: 5, accessLevelName: "Hybiot 5 Floor", accessSchedule: "All-Day Tempalte", accessPoint: "Access Level 9050111111ABCFAAA Door 1  ,  Access Level 9050111111ABCFAAA Door 6" },
        { id: 6, accessLevelName: "Hybiot 5 Floor", accessSchedule: "All-Day Tempalte", accessPoint: "Access Level 9050111111ABCFAAA Door 1  ,  Access Level 9050111111ABCFAAA Door 2" },
    ]);

    const [searchText, setSearchText] = useState("");
    const [deleteAnchorEl, setDeleteAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedRowIds, setSelectedRowIds] = useState<number[]>([]);
    const [page, setPage] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(5);

    const theme = useTheme();

    const filteredRows = rows.filter(
        (row) =>
            row.accessLevelName.toLowerCase().includes(searchText.toLowerCase()) ||
            row.accessSchedule.toLowerCase().includes(searchText.toLowerCase()) ||
            row.accessPoint.toLowerCase().includes(searchText.toLowerCase())
    );

    // Pagination
    const pageCount = Math.ceil(filteredRows.length / pageSize);
    const paginatedRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

    const handleAddRow = () => {
        const newId = rows.length ? Math.max(...rows.map((r) => r.id)) + 1 : 1;
        setRows([
            ...rows,
            { id: newId, accessLevelName: "Hybiot 2 Floor", accessSchedule: "All-Day Tempalte", accessPoint: "Access Level 9050111111ABCFAAA Door 1  ,  Access Level 9050111111ABCFAAA Door 2" },
        ]);
    };

    const handleDeleteClick = (event: React.MouseEvent<HTMLButtonElement>) => setDeleteAnchorEl(event.currentTarget);
    const handleDeleteClose = () => setDeleteAnchorEl(null);
    const handleDeleteSelected = () => {
        setRows(rows.filter((row) => !selectedRowIds.includes(row.id)));
        setSelectedRowIds([]);
        handleDeleteClose();
    };
    const handleDeleteAll = () => {
        setRows([]);
        setSelectedRowIds([]);
        handleDeleteClose();
    };

    const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => setPage(value);
    const handlePageSizeChange = (event: any) => {
        setPageSize(Number(event.target.value));
        setPage(1);
    };

    const columns = [
        { field: "accessLevelName", headerName: "Access Level Name", flex: 1, cellClassName: "accessLevelCell", headerClassName: "accessLevelHeader" },
        { field: "accessSchedule", headerName: "Access Schedule", flex: 1 },
        { field: "accessPoint", headerName: "Access Point", flex: 3 },
    ];

    return (
        <Box sx={{ width: "100vw", padding: 2, paddingX: 4 }}>
            {/* Top Toolbar */}
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                <Box sx={{ display: "flex", gap: 1 }}>
                    <Button sx={{
                        color: theme.palette.text.primary,
                        ml: '10px',
                        gap: '5px',
                        mr: '10px',
                        backgroundColor: theme.palette.mode === 'dark' ? 'transparent' : theme.palette.background.default,
                        border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
                        borderRadius: '10px',
                        '&:hover': { backgroundColor: '#237bd42f', border: '1px solid #3bb1ffff' },
                        '&:hover .add-icon': { color: '#3bb1ff' },
                        '&:hover .add-text': { color: '#3bb1ff' },
                    }} onClick={handleAddRow}>
                        <AddIcon className="add-icon" />
                        <Typography className="add-text" sx={{ textTransform: 'none' }}>Add</Typography>
                    </Button>

                    <Button
                        sx={{
                            color: theme.palette.text.primary,
                            ml: '10px',
                            gap: '5px',
                            mr: '10px',
                            backgroundColor: theme.palette.mode === 'dark' ? 'transparent' : theme.palette.background.default,
                            border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
                            borderRadius: '10px',
                            '&:hover': { backgroundColor: '#237bd42f', border: '1px solid #3bb1ffff' },
                            '&:hover .more-icon': { color: '#3bb1ff' },
                            '&:hover .drop-icon': { color: '#3bb1ff' },
                            '&:hover .more-text': { color: '#3bb1ff' },
                        }}
                        endIcon={<ArrowDropDownOutlinedIcon className="drop-icon" />}
                        onClick={handleDeleteClick}
                    >
                        <GridViewOutlinedIcon className="more-icon" />
                        <Typography className="more-text" sx={{ textTransform: 'none' }}>More</Typography>
                    </Button>
                    <Menu anchorEl={deleteAnchorEl} open={Boolean(deleteAnchorEl)} onClose={handleDeleteClose}>
                        <MenuItem onClick={handleDeleteSelected} disabled={!selectedRowIds.length}>Delete Selected</MenuItem>
                        <MenuItem onClick={handleDeleteAll}>Delete All</MenuItem>
                    </Menu>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <TextField
                        size="small"
                        placeholder="Search..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px", border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#f0f0f0'}`, backgroundColor: theme.palette.mode === 'dark' ? 'transparent' : theme.palette.background.default } }}
                        InputProps={{ endAdornment: (<InputAdornment position="end"><SearchOutlinedIcon /></InputAdornment>) }}
                    />

                    <Button sx={{
                        color: theme.palette.text.primary,
                        backgroundColor: theme.palette.mode === 'dark' ? 'transparent' : theme.palette.background.default,
                        border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
                        borderRadius: '10px',
                        '&:hover': { backgroundColor: '#237bd42f', border: '1px solid #3bb1ffff' },
                        '&:hover .table-icon': { color: '#3bb1ff' }
                    }}>
                        <TableChartOutlinedIcon className="table-icon" />
                    </Button>

                    <Button sx={{
                        color: theme.palette.text.primary,
                        backgroundColor: theme.palette.mode === 'dark' ? 'transparent' : theme.palette.background.default,
                        border: `1px solid ${theme.palette.mode === 'dark' ? '#ffffffff' : '#ccc'}`,
                        borderRadius: '10px',
                        '&:hover': { backgroundColor: '#237bd42f', border: '1px solid #3bb1ffff' },
                        '&:hover .filter-icon': { color: '#3bb1ff' }
                    }}>
                        <TuneTwoToneIcon className="filter-icon" />
                    </Button>
                </Box>
            </Box>

            {/* DataGrid */}
            <Box sx={{ height: 700, width: "100%" }}>
                <DataGridPremium
                    rows={paginatedRows}
                    columns={columns}
                    checkboxSelection
                    onRowSelectionModelChange={(model) =>
                        setSelectedRowIds((model as unknown as (string | number)[]).map(Number))
                    }
                    sx={{
                        "& .accessLevelCell": { color: "#2196f3", fontWeight: "bold" },
                        "& .MuiDataGrid-row:hover": { backgroundColor: "#bbdefb6b" },
                        "& .accessLevelHeader": { fontWeight: "bold" },
                    }}
                    slots={{ toolbar: GridToolbar }}
                    hideFooter
                />
            </Box>

            {/* Custom Pagination */}
            <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center", mt: 2 }}>
                <Typography>
                    {`${Math.min(page * pageSize, filteredRows.length)} of ${filteredRows.length} items`}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Pagination count={pageCount} page={page} onChange={handlePageChange} color="primary" />
                    <FormControl size="small" sx={{backgroundColor: theme.palette.mode === 'dark' ? 'transparent' : theme.palette.background.default,}}>
                        <Select value={pageSize.toString()} onChange={handlePageSizeChange}>
                            {[5, 10, 25, 50].map((size) => (
                                <MenuItem key={size} value={size}>{size}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Box>
            </Box>
        </Box>
    );
}
