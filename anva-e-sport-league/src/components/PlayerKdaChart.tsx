import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface PlayerKdaChartProps {
  player: { name: string; nickname: string; id: string };
  points: { label: string; kda: number; date: string }[];
}

export default function PlayerKdaChart({ player, points }: PlayerKdaChartProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // Clear previous elements
    d3.select(svgRef.current).selectAll('*').remove();

    const containerWidth = containerRef.current.getBoundingClientRect().width || 450;
    const height = 180;
    const margin = { top: 25, right: 25, bottom: 35, left: 35 };

    const svg = d3.select(svgRef.current)
      .attr('width', containerWidth)
      .attr('height', height);

    // X scale
    const xScale = d3.scalePoint()
      .domain(points.map(d => d.label))
      .range([margin.left, containerWidth - margin.right])
      .padding(0.4);

    // Y scale
    const maxKda = d3.max(points, d => d.kda) || 5;
    const yScale = d3.scaleLinear()
      .domain([0, Math.max(4, maxKda * 1.15)])
      .range([height - margin.bottom, margin.top]);

    // Create Gradient fill under line
    const gradientId = `kda-gradient-${player.id}`;
    const defs = svg.append('defs');
    const linearGradient = defs.append('linearGradient')
      .attr('id', gradientId)
      .attr('x1', '0')
      .attr('y1', '0')
      .attr('x2', '0')
      .attr('y2', '1');

    linearGradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#d4af37') // Gold/Amber Accent
      .attr('stop-opacity', '0.25');

    linearGradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#d4af37')
      .attr('stop-opacity', '0.0');

    // Horizontal Grid lines
    const yTicks = 4;
    svg.append('g')
      .attr('class', 'grid')
      .attr('stroke', '#27272a') // zinc-800
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '3,3')
      .selectAll('line')
      .data(yScale.ticks(yTicks))
      .enter()
      .append('line')
      .attr('x1', margin.left)
      .attr('x2', containerWidth - margin.right)
      .attr('y1', d => yScale(d))
      .attr('y2', d => yScale(d));

    // Axes
    const xAxis = d3.axisBottom(xScale).tickSize(4);
    const yAxis = d3.axisLeft(yScale).ticks(yTicks).tickSize(4);

    // Render X Axis
    svg.append('g')
      .attr('transform', `translate(0, ${height - margin.bottom})`)
      .call(xAxis)
      .attr('color', '#3f3f46') // zinc-700
      .selectAll('text')
      .attr('color', '#71717a') // zinc-500
      .attr('font-size', '9px')
      .attr('font-family', 'ui-monospace, monospace');

    // Render Y Axis
    svg.append('g')
      .attr('transform', `translate(${margin.left}, 0)`)
      .call(yAxis)
      .attr('color', '#3f3f46')
      .selectAll('text')
      .attr('color', '#71717a')
      .attr('font-size', '9px')
      .attr('font-family', 'ui-monospace, monospace');

    // Line generator
    const lineGenerator = d3.line<{ label: string; kda: number }>()
      .x(d => xScale(d.label) || 0)
      .y(d => yScale(d.kda))
      .curve(d3.curveMonotoneX);

    // Area generator for gradient fill
    const areaGenerator = d3.area<{ label: string; kda: number }>()
      .x(d => xScale(d.label) || 0)
      .y0(height - margin.bottom)
      .y1(d => yScale(d.kda))
      .curve(d3.curveMonotoneX);

    // Append area path
    svg.append('path')
      .datum(points)
      .attr('fill', `url(#${gradientId})`)
      .attr('d', areaGenerator);

    // Append line path
    svg.append('path')
      .datum(points)
      .attr('fill', 'none')
      .attr('stroke', '#d4af37') // Gold / Amber
      .attr('stroke-width', 2.0)
      .attr('d', lineGenerator);

    // Append dots
    svg.selectAll('.dot')
      .data(points)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', d => xScale(d.label) || 0)
      .attr('cy', d => yScale(d.kda))
      .attr('r', 3.5)
      .attr('fill', '#09090b') // zinc-950 background
      .attr('stroke', '#d4af37') // Gold / Amber
      .attr('stroke-width', 1.5)
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this)
          .transition()
          .duration(100)
          .attr('r', 5.5)
          .attr('fill', '#d4af37');
      })
      .on('mouseout', function(event, d) {
        d3.select(this)
          .transition()
          .duration(100)
          .attr('r', 3.5)
          .attr('fill', '#09090b');
      });

    // Add value labels on top of dots
    svg.selectAll('.chart-label')
      .data(points)
      .enter()
      .append('text')
      .attr('class', 'chart-label')
      .attr('x', d => xScale(d.label) || 0)
      .attr('y', d => yScale(d.kda) - 8)
      .attr('text-anchor', 'middle')
      .attr('fill', '#e4e4e7') // zinc-200
      .attr('font-size', '9px')
      .attr('font-weight', 'semibold')
      .attr('font-family', 'ui-monospace, monospace')
      .text(d => d.kda.toFixed(1));

    // Handle responsiveness on resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.getBoundingClientRect().width;
      svg.attr('width', newWidth);
      xScale.range([margin.left, newWidth - margin.right]);

      svg.selectAll('.grid line')
        .attr('x2', newWidth - margin.right);

      svg.selectAll('.dot')
        .attr('cx', d => xScale((d as any).label) || 0);

      svg.selectAll('.chart-label')
        .attr('x', d => xScale((d as any).label) || 0);

      // Re-render paths
      svg.select('path:nth-of-type(1)').attr('d', areaGenerator(points));
      svg.select('path:nth-of-type(2)').attr('d', lineGenerator(points));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [points, player.id]);

  return (
    <div ref={containerRef} className="w-full bg-neutral-900/40 border border-zinc-850 rounded-lg p-4 relative shadow-[inset_0_0_12px_rgba(0,0,0,0.5)]">
      <div className="flex justify-between items-center mb-2 px-1">
        <div>
          <span className="text-[9px] text-[#d4af37] uppercase tracking-widest font-mono font-bold block">
            KDA Evolution Tracker
          </span>
          <h5 className="text-[11px] font-mono text-zinc-300 mt-0.5">
            Riwayat Grafik KDA: <span className="text-white font-bold">{player.nickname}</span> ({player.name})
          </h5>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#d4af37] bg-yellow-500/5 px-2 py-0.5 border border-yellow-500/10 rounded">
          <span className="h-1 text-1 bg-[#d4af37] rounded-full animate-pulse"></span>
          <span>D3 RENDER ACCELERATED</span>
        </div>
      </div>
      
      <svg ref={svgRef} className="block w-full overflow-visible"></svg>
    </div>
  );
}
