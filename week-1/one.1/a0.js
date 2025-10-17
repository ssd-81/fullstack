// create a function that takes  an array of objects as input, and returns the users whose age > 18 and are male 
func miner(startIndex uint, stepSize uint, data [][]any, initialNonce any, targetPrefix string, foundCh chan uint, stopMining chan struct{}, wg *sync.WaitGroup) {
    defer wg.Done()
    
    // Start searching from the goroutine's designated starting point
    nonce := startIndex

    // Loop until a solution is found or the stop signal is received
    for {
        select {
        case <-stopMining:
            // Another goroutine found the solution; exit immediately.
            return
        default:
            // Continue working
        }

        tempBlock := hashBlock{
            Data: data,
            Nonce: nonce,
        }
        
        // This is the CRITICAL slow step in your original code.
        // It should be optimized outside of this example, but it's kept here for flow.
        jsonSerializedData , err := json.Marshal(tempBlock)
        if err != nil {
            // Handle error, maybe log and return
            return
        }

        // Assuming hash.CheckSolution is your hashing and comparison logic
        if hash.CheckSolution(jsonSerializedData, targetPrefix) {
            select {
            case foundCh <- nonce:
                // Solution found and sent. Now wait for the stop signal.
                return
            default:
                // A solution was already found by another goroutine.
                // Just return and let the main function close the stopMining channel.
                return
            }
        }
        
        // Increment the nonce by the step size (e.g., 0, N, 2N, 3N...)
        nonce += stepSize
    }
}