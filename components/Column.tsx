'use client'

import React, {useState, useEffect, useMemo} from 'react'
import Task from "@/components/Task"
import { useTaskStore, Status } from '@/lib/store'

const Column = ({title, status}:{
    title:string,
    status: Status
}) => {
    
    const tasks = useTaskStore(state => state.tasks)
    const filteredTasks = useMemo(
        () => tasks.filter(task=>task.status === status),
        [tasks, status]
    )

    const updateTask = useTaskStore(state => state.updateTask)
    const draggedTask = useTaskStore(state => state.draggedTask)
    const dragTask = useTaskStore(state => state.dragTask)

    useEffect(()=>{
        useTaskStore.persist.rehydrate()
    }, [])

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        if(!draggedTask) return
        updateTask(draggedTask, status)
        dragTask(null)
    }

  return (
    <>
    <section className="flex-1 h-[600px]">
        <h2 className="font-serif text-2xl ml-1 font-semibold">{title}</h2>
        <div className="mt-3 5 h-full w-full flex-1 rounded-xl bg-gray-700"
            onDrop={handleDrop}
            onDragOver={e=>e.preventDefault()}
        >
            <div className="flex flex-col gap-4">
                {filteredTasks.map(task=>(
                    <Task key={task.id} {...task} />
                ))}
            </div>
        </div>
    </section>
    </>
  )
}

export default Column